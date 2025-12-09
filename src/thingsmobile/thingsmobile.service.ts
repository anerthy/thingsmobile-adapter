import { Injectable } from '@nestjs/common';
import { GetSimListLiteThingsmobileDto } from './dto/get-sim-list-lite-thingsmobile.dto';
import { UpdateSimNameThingsmobileDto } from './dto/update-sim-name.thingsmobile.dto';
import { ActivateSimThingsmobileDto } from './dto/activate-sim.thingsmobile.dto';
// const fetch = require('node-fetch');
// import fetch from 'node-fetch';
@Injectable()
export class ThingsmobileService {
  private readonly BASE_URL =
    'https://api.thingsmobile.com/services/business-api';

  async activateSim(activateSimThingsmobileDto: ActivateSimThingsmobileDto) {
    const { username, token, msisdn, simBarcode } = activateSimThingsmobileDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);
      urlencoded.append('simBarcode', simBarcode);

      const response = await fetch(`${this.BASE_URL}/activateSim`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: urlencoded,
        redirect: 'follow',
      });

      const data = await response.text();

      return data;
    } catch (error) {
      console.log(error);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      return { error: 'Error fetching SIM list lite data', details: error };
    }
  }

  async getSimListLite(
    getSimListLiteThingsmobileDto: GetSimListLiteThingsmobileDto,
  ) {
    const { username, token } = getSimListLiteThingsmobileDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);

      const response = await fetch(`${this.BASE_URL}/simListLite`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: urlencoded,
        redirect: 'follow',
      });

      const data = await response.text();

      return data;
    } catch (error) {
      console.log(error);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      return { error: 'Error fetching SIM list lite data', details: error };
    }
  }

  async getCustomPlanList(
    getSimListLiteThingsmobileDto: GetSimListLiteThingsmobileDto,
  ) {
    const { username, token } = getSimListLiteThingsmobileDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);

      const response = await fetch(`${this.BASE_URL}/customPlanList`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: urlencoded,
        redirect: 'follow',
      });

      const data = await response.text();

      return data;
    } catch (error) {
      console.log(error);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      return { error: 'Error fetching custom plan list data', details: error };
    }
  }

  async updateSimName(
    updateSimNameThingsmobileDto: UpdateSimNameThingsmobileDto,
  ) {
    const { username, token, msisdn, name } = updateSimNameThingsmobileDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);
      urlencoded.append('name', name);

      const response = await fetch(`${this.BASE_URL}/updateSimName`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: urlencoded,
        redirect: 'follow',
      });

      const data = await response.text();

      return data;
    } catch (error) {
      console.log(error);

      return {
        error: 'Error fetching updateSimName list data',
        details: error,
      };
    }
  }

  health() {
    return `thingsmobile service is healthy`;
  }
}
