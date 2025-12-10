/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import {
  ActivateSimDto,
  UpdateSimNameDto,
  BlockSimDto,
  ChangeSimPlanDto,
  CreateCustomPlanDto,
  SimListLiteDto,
  DeactivateSimDto,
  DisconnectSimDto,
  RechargeSimDto,
  SimStatusDto,
  UnblockSimDto,
  UpdateSimTagDto,
  CustomPlanListDto,
} from './dto';
import { ModifyCustomPlanDto } from './dto/modify-custom-plan.dto';
import fetch from 'node-fetch';
@Injectable()
export class ThingsmobileService {
  private readonly BASE_URL =
    'https://api.thingsmobile.com/services/business-api';

  health() {
    return `Thingsmobile service is healthy`;
  }

  async activateSim(activateSimDto: ActivateSimDto) {
    const { username, token, msisdn, simBarcode } = activateSimDto;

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

      return { error: 'Error activating SIM', details: error };
    }
  }

  async blockSim(blockSimDto: BlockSimDto) {
    const { username, token, msisdn } = blockSimDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);

      const response = await fetch(`${this.BASE_URL}/blockSim`, {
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

      return { error: 'Error blocking SIM', details: error };
    }
  }

  async changeSimPlan(changeSimPlanDto: ChangeSimPlanDto) {
    const { username, token, msisdn, customPlanId } = changeSimPlanDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);
      urlencoded.append('customPlanId', customPlanId);

      const response = await fetch(`${this.BASE_URL}/changeSimPlan`, {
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

      return { error: 'Error changing SIM plan', details: error };
    }
  }

  async createCustomPlan(createCustomPlanDto: CreateCustomPlanDto) {
    const {
      username,
      token,
      name,
      simAutorechargeEnabled,
      simAutorechargeCreditThreshold,
      simAutorechargeAmount,
    } = createCustomPlanDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('name', name);
      urlencoded.append(
        'simAutorechargeEnabled',
        simAutorechargeEnabled.toString(),
      );
      urlencoded.append(
        'simAutorechargeCreditThreshold',
        simAutorechargeCreditThreshold.toString(),
      );
      urlencoded.append(
        'simAutorechargeAmount',
        simAutorechargeAmount.toString(),
      );

      const response = await fetch(`${this.BASE_URL}/createCustomPlan`, {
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

      return { error: 'Error creating custom plan', details: error };
    }
  }

  async customPlanList(customPlanListDto: CustomPlanListDto) {
    const { username, token } = customPlanListDto;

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

      return { error: 'Error fetching custom plan list data', details: error };
    }
  }

  async deactivateSim(deactivateSimDto: DeactivateSimDto) {
    const { username, token, msisdn } = deactivateSimDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);

      const response = await fetch(`${this.BASE_URL}/deactivateSim`, {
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

      return { error: 'Error deactivating SIM', details: error };
    }
  }

  async disconnectSim(disconnectSimDto: DisconnectSimDto) {
    const { username, token, msisdn } = disconnectSimDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);

      const response = await fetch(`${this.BASE_URL}/deactivateSim`, {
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

      return { error: 'Error disconnecting SIM', details: error };
    }
  }

  async modifyCustomPlan(modifyCustomPlanDto: ModifyCustomPlanDto) {
    const {
      username,
      token,
      id,
      name,
      simAutorechargeEnabled,
      simAutorechargeCreditThreshold,
      simAutorechargeAmount,
    } = modifyCustomPlanDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('id', id);
      urlencoded.append('name', name);
      urlencoded.append(
        'simAutorechargeEnabled',
        simAutorechargeEnabled.toString(),
      );
      urlencoded.append(
        'simAutorechargeCreditThreshold',
        simAutorechargeCreditThreshold.toString(),
      );
      urlencoded.append(
        'simAutorechargeAmount',
        simAutorechargeAmount.toString(),
      );

      const response = await fetch(`${this.BASE_URL}/modifyCustomPlan`, {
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

      return { error: 'Error disconnecting SIM', details: error };
    }
  }

  async rechargeSim(rechargeSimDto: RechargeSimDto) {
    const { username, token, msisdn, amount } = rechargeSimDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);
      urlencoded.append('amount', amount.toString());

      const response = await fetch(`${this.BASE_URL}/rechargeSim`, {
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

      return { error: 'Error recharging SIM', details: error };
    }
  }

  async simListLite(simListLiteDto: SimListLiteDto) {
    const {
      username,
      token,
      name,
      tag,
      status,
      page = '1',
      pageSize = '500',
    } = simListLiteDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);

      if (name) urlencoded.append('name', name);
      if (tag) urlencoded.append('tag', tag);
      if (status) urlencoded.append('status', status);
      if (page) urlencoded.append('page', page);
      if (pageSize) urlencoded.append('pageSize', pageSize);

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

      return { error: 'Error fetching SIM list lite data', details: error };
    }
  }

  async simStatus(simStatusDto: SimStatusDto) {
    const { username, token, msisdn, page, pageSize } = simStatusDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);
      if (page) urlencoded.append('page', page);
      if (pageSize) urlencoded.append('pageSize', pageSize);

      const response = await fetch(`${this.BASE_URL}/simStatus`, {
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

      return { error: 'Error fetching SIM status data', details: error };
    }
  }

  async unblockSim(unblockSimDto: UnblockSimDto) {
    const { username, token, msisdn } = unblockSimDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);

      const response = await fetch(`${this.BASE_URL}/unblockSim`, {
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

      return { error: 'Error unblocking SIM', details: error };
    }
  }

  async updateSimName(updateSimNameDto: UpdateSimNameDto) {
    const { username, token, msisdn, name } = updateSimNameDto;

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
        error: 'Error updating SIM name',
        details: error,
      };
    }
  }

  async updateSimTag(updateSimTagDto: UpdateSimTagDto) {
    const { username, token, msisdn, tag } = updateSimTagDto;

    try {
      const urlencoded = new URLSearchParams();
      urlencoded.append('username', username);
      urlencoded.append('token', token);
      urlencoded.append('msisdn', msisdn);
      urlencoded.append('tag', tag);

      const response = await fetch(`${this.BASE_URL}/updateSimTag`, {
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
        error: 'Error updating SIM tag',
        details: error,
      };
    }
  }
}
