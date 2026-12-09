import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Alerts } from "./resources/alerts.js";
import { Channelplacementgroups } from "./resources/channelplacementgroups.js";
import { Nodes } from "./resources/nodes.js";
import { Operations } from "./resources/operations.js";
import { Prod } from "./resources/prod.js";
import { Programs } from "./resources/programs.js";
import { Schedule } from "./resources/schedule.js";
import { Start } from "./resources/start.js";
import { Stop } from "./resources/stop.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Elemental MediaLive. 3 operation(s).
 */
export class AmazonMedialiveClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #alerts?: Alerts;
  #channelplacementgroups?: Channelplacementgroups;
  #nodes?: Nodes;
  #operations?: Operations;
  #prod?: Prod;
  #programs?: Programs;
  #schedule?: Schedule;
  #start?: Start;
  #stop?: Stop;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_MEDIALIVE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonMedialiveClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get alerts(): Alerts {
    return (this.#alerts ??= new Alerts(this.#rawClient, this.#servers, this.#auth));
  }

  get channelplacementgroups(): Channelplacementgroups {
    return (this.#channelplacementgroups ??= new Channelplacementgroups(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get nodes(): Nodes {
    return (this.#nodes ??= new Nodes(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get prod(): Prod {
    return (this.#prod ??= new Prod(this.#rawClient, this.#servers, this.#auth));
  }

  get programs(): Programs {
    return (this.#programs ??= new Programs(this.#rawClient, this.#servers, this.#auth));
  }

  get schedule(): Schedule {
    return (this.#schedule ??= new Schedule(this.#rawClient, this.#servers, this.#auth));
  }

  get start(): Start {
    return (this.#start ??= new Start(this.#rawClient, this.#servers, this.#auth));
  }

  get stop(): Stop {
    return (this.#stop ??= new Stop(this.#rawClient, this.#servers, this.#auth));
  }
}
