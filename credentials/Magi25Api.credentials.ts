import {
  ICredentialType,
  INodeProperties,
} from 'n8n-workflow';

export class Magi25Api implements ICredentialType {
  name = 'magi25Api';
  displayName = 'Magi 2.5 API';
  documentationUrl = 'https://muapi.ai/access-keys';
  properties: INodeProperties[] = [
    {
      displayName: 'API Key',
      name: 'apiKey',
      type: 'string',
      typeOptions: {
        password: true,
      },
      default: '',
      required: true,
    },
  ];
}
