import 'dotenv/config';
import {
  SQSClient,
  SendMessageCommand,
  ReceiveMessageCommand,
  DeleteMessageCommand
} from "@aws-sdk/client-sqs";

const queueUrl = "https://sqs.sa-east-1.amazonaws.com/349070092179/fila-poc";

const client = new SQSClient({
  region: process.env.AWS_REGION,
  endpoint: "https://sqs.sa-east-1.amazonaws.com",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID.trim(),
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY.trim()
  }
});

async function enviarMensagem() {
  try {
    const data = await client.send(new SendMessageCommand({
      QueueUrl: queueUrl,
      MessageBody: "Mensagem de teste: Trabalho SQS"
    }));
    console.log("Mensagem enviada com sucesso!");
  } catch (err) {
    console.error("Erro ao enviar mensagem:", err);
  }
}

async function receberMensagem() {
  try {
    const resposta = await client.send(new ReceiveMessageCommand({
      QueueUrl: queueUrl,
      MaxNumberOfMessages: 1,
      WaitTimeSeconds: 5
    }));

    const mensagem = resposta.Messages?.[0];

    if (mensagem) {
      console.log("Mensagem recebida:", mensagem.Body);
      // await client.send(new DeleteMessageCommand({
      //   QueueUrl: queueUrl,
      //   ReceiptHandle: mensagem.ReceiptHandle
      // }));
      // console.log("Mensagem excluída da fila.");
    } else {
      console.log("Nenhuma mensagem disponível.");
    }
  } catch (err) {
    console.error("Erro ao receber mensagem:", err);
  }
}

(async () => {
  await enviarMensagem();
  await receberMensagem();
})();

