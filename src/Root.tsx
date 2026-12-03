import React from 'react';
import {Composition} from 'remotion';
import {StorageVideo, FPS, DURATION_IN_FRAMES, WIDTH, HEIGHT} from './StorageVideo';
import {YahooReel, DURATION_IN_FRAMES as YAHOO_FRAMES} from './YahooReel';
import {CarWashReel, DURATION_IN_FRAMES as CARWASH_FRAMES} from './CarWashReel';
import {AttReel, DURATION_IN_FRAMES as ATT_FRAMES} from './AttReel';
import {OwnershipReel, DURATION_IN_FRAMES as OWNERSHIP_FRAMES} from './OwnershipReel';
import {LaundromatReel, DURATION_IN_FRAMES as LAUNDROMAT_FRAMES} from './LaundromatReel';
import {InflationReel, DURATION_IN_FRAMES as INFLATION_FRAMES} from './InflationReel';
import {SciReel, DURATION_IN_FRAMES as SCI_FRAMES} from './SciReel';
import {CertainReel, DURATION_IN_FRAMES as CERTAIN_FRAMES} from './CertainReel';
import {DragReel, DURATION_IN_FRAMES as DRAG_FRAMES} from './DragReel';
import {MonthsReel, DURATION_IN_FRAMES as MONTHS_FRAMES} from './MonthsReel';
import {MajorReel, DURATION_IN_FRAMES as MAJOR_FRAMES} from './MajorReel';
import {MinimumReel, DURATION_IN_FRAMES as MINIMUM_FRAMES} from './MinimumReel';
import {HeirsReel, DURATION_IN_FRAMES as HEIRS_FRAMES} from './HeirsReel';
import {SafeReel, DURATION_IN_FRAMES as SAFE_FRAMES} from './SafeReel';
import {QuibiReel, DURATION_IN_FRAMES as QUIBI_FRAMES} from './QuibiReel';
import {WasteReel, DURATION_IN_FRAMES as WASTE_FRAMES} from './WasteReel';
import {LifetimeReel, DURATION_IN_FRAMES as LIFETIME_FRAMES} from './LifetimeReel';
import {PestReel, DURATION_IN_FRAMES as PEST_FRAMES} from './PestReel';
import {ParcReel, DURATION_IN_FRAMES as PARC_FRAMES} from './ParcReel';
import {RefundReel, DURATION_IN_FRAMES as REFUND_FRAMES} from './RefundReel';
import {CintasReel, DURATION_IN_FRAMES as CINTAS_FRAMES} from './CintasReel';
import {ToysReel, DURATION_IN_FRAMES as TOYS_FRAMES} from './ToysReel';
import {PayFirstReel, DURATION_IN_FRAMES as PAYFIRST_FRAMES} from './PayFirstReel';
import {VulcanReel, DURATION_IN_FRAMES as VULCAN_FRAMES} from './VulcanReel';
import {SearsReel, DURATION_IN_FRAMES as SEARS_FRAMES} from './SearsReel';
import {FeeReel, DURATION_IN_FRAMES as FEE_FRAMES} from './FeeReel';
import {FastenalReel, DURATION_IN_FRAMES as FASTENAL_FRAMES} from './FastenalReel';
import {QwiksterReel, DURATION_IN_FRAMES as QWIKSTER_FRAMES} from './QwiksterReel';
import {MillionaireReel, DURATION_IN_FRAMES as MILLIONAIRE_FRAMES} from './MillionaireReel';
import {WaterReel, DURATION_IN_FRAMES as WATER_FRAMES} from './WaterReel';
import {CokeReel, DURATION_IN_FRAMES as COKE_FRAMES} from './CokeReel';
import {RatioReel, DURATION_IN_FRAMES as RATIO_FRAMES} from './RatioReel';
import {LabelReel, DURATION_IN_FRAMES as LABEL_FRAMES} from './LabelReel';
import {PhantomReel, DURATION_IN_FRAMES as PHANTOM_FRAMES} from './PhantomReel';
import {AmazonReel, DURATION_IN_FRAMES as AMAZON_FRAMES} from './AmazonReel';
import {BlockbusterReel, DURATION_IN_FRAMES as BLOCK_FRAMES} from './BlockbusterReel';
import {DriftReel, DURATION_IN_FRAMES as DRIFT_FRAMES} from './DriftReel';
import {AwsReel, DURATION_IN_FRAMES as AWS_FRAMES} from './AwsReel';
import {ToyReel, DURATION_IN_FRAMES as TOY_FRAMES} from './ToyReel';
import {SaverReel, DURATION_IN_FRAMES as SAVER_FRAMES} from './SaverReel';
import {MarginReel, DURATION_IN_FRAMES as MARGIN_FRAMES} from './MarginReel';
import {LotteryReel, DURATION_IN_FRAMES as LOTTERY_FRAMES} from './LotteryReel';
import {BottleReel, DURATION_IN_FRAMES as BOTTLE_FRAMES} from './BottleReel';
import {KodakReel, DURATION_IN_FRAMES as KODAK_FRAMES} from './KodakReel';
import {CullReel, DURATION_IN_FRAMES as CULL_FRAMES} from './CullReel';
import {RunwayReel, DURATION_IN_FRAMES as RUNWAY_FRAMES} from './RunwayReel';
import {SpreadReel, DURATION_IN_FRAMES as SPREAD_FRAMES} from './SpreadReel';
import {VendReel, DURATION_IN_FRAMES as VEND_FRAMES} from './VendReel';
import {ExciteReel, DURATION_IN_FRAMES as EXCITE_FRAMES} from './ExciteReel';
import {HoursReel, DURATION_IN_FRAMES as HOURS_FRAMES} from './HoursReel';
import {IndexReel, DURATION_IN_FRAMES as INDEX_FRAMES} from './IndexReel';
import {LeaseReel, DURATION_IN_FRAMES as LEASE_FRAMES} from './LeaseReel';
import {OwnersReel, DURATION_IN_FRAMES as OWNERS_FRAMES} from './OwnersReel';
import {RentReel, DURATION_IN_FRAMES as RENT_FRAMES} from './RentReel';
import {SudsReel, DURATION_IN_FRAMES as SUDS_FRAMES} from './SudsReel';
import {DrawReel, DURATION_IN_FRAMES as DRAW_FRAMES} from './DrawReel';
import {KeepReel, DURATION_IN_FRAMES as KEEP_FRAMES} from './KeepReel';
import {BlackberryReel, DURATION_IN_FRAMES as BLACKBERRY_FRAMES} from './BlackberryReel';
import {SanitationReel, DURATION_IN_FRAMES as SANITATION_FRAMES} from './SanitationReel';
import {ActiveReel, DURATION_IN_FRAMES as ACTIVE_FRAMES} from './ActiveReel';
import {HeadstartReel, DURATION_IN_FRAMES as HEADSTART_FRAMES} from './HeadstartReel';
import {BrandReel, DURATION_IN_FRAMES as BRAND_FRAMES} from './BrandReel';
import {NokiaReel, DURATION_IN_FRAMES as NOKIA_FRAMES} from './NokiaReel';
import {PalletReel, DURATION_IN_FRAMES as PALLET_FRAMES} from './PalletReel';
import {DepreciationReel, DURATION_IN_FRAMES as DEPRECIATION_FRAMES} from './DepreciationReel';
import {GoldReel, DURATION_IN_FRAMES as GOLD_FRAMES} from './GoldReel';
import {BordersReel, DURATION_IN_FRAMES as BORDERS_FRAMES} from './BordersReel';
import {RevenueReel, DURATION_IN_FRAMES as REVENUE_FRAMES} from './RevenueReel';
import {OutputReel, DURATION_IN_FRAMES as OUTPUT_FRAMES} from './OutputReel';
import {GrindReel, DURATION_IN_FRAMES as GRIND_FRAMES} from './GrindReel';
import {PerHourReel, DURATION_IN_FRAMES as PERHOUR_FRAMES} from './PerHourReel';
import {HardestReel, DURATION_IN_FRAMES as HARDEST_FRAMES} from './HardestReel';
import {CapitalReel, DURATION_IN_FRAMES as CAPITAL_FRAMES} from './CapitalReel';
import {StillReel, DURATION_IN_FRAMES as STILL_FRAMES} from './StillReel';
import {ShedReel, DURATION_IN_FRAMES as SHED_FRAMES} from './ShedReel';
import {PaymentReel, DURATION_IN_FRAMES as PAYMENT_FRAMES} from './PaymentReel';
import {NeverstopReel, DURATION_IN_FRAMES as NEVERSTOP_FRAMES} from './NeverstopReel';
import {WonderReel, DURATION_IN_FRAMES as WONDER_FRAMES} from './WonderReel';
import {RallyReel, DURATION_IN_FRAMES as RALLY_FRAMES} from './RallyReel';
import {NumbersReel, DURATION_IN_FRAMES as NUMBERS_FRAMES} from './NumbersReel';
import {SpeedReel, DURATION_IN_FRAMES as SPEED_FRAMES} from './SpeedReel';
import {NestReel, DURATION_IN_FRAMES as NEST_FRAMES} from './NestReel';
import {CeilingReel, DURATION_IN_FRAMES as CEILING_FRAMES} from './CeilingReel';
import {MattressReel, DURATION_IN_FRAMES as MATTRESS_FRAMES} from './MattressReel';
import {GroundReel, DURATION_IN_FRAMES as GROUND_FRAMES} from './GroundReel';
import {UglyReel, DURATION_IN_FRAMES as UGLY_FRAMES} from './UglyReel';
import {ForecastReel, DURATION_IN_FRAMES as FORECAST_FRAMES} from './ForecastReel';
import {PassiveReel, DURATION_IN_FRAMES as PASSIVE_FRAMES} from './PassiveReel';
import {WaitReel, DURATION_IN_FRAMES as WAIT_FRAMES} from './WaitReel';
import {PremiumReel, DURATION_IN_FRAMES as PREMIUM_FRAMES} from './PremiumReel';
import {ThroneReel, DURATION_IN_FRAMES as THRONE_FRAMES} from './ThroneReel';
import {PoolReel, DURATION_IN_FRAMES as POOL_FRAMES} from './PoolReel';
import {NewCarReel, DURATION_IN_FRAMES as NEWCAR_FRAMES} from './NewCarReel';
import {VaultReel, DURATION_IN_FRAMES as VAULT_FRAMES} from './VaultReel';
import {VendorReel, DURATION_IN_FRAMES as VENDOR_FRAMES} from './VendorReel';
import {RealReel, DURATION_IN_FRAMES as REAL_FRAMES} from './RealReel';
import {WantedReel, DURATION_IN_FRAMES as WANTED_FRAMES} from './WantedReel';
import {AutopayReel, DURATION_IN_FRAMES as AUTOPAY_FRAMES} from './AutopayReel';
import {TuitionReel, DURATION_IN_FRAMES as TUITION_FRAMES} from './TuitionReel';
import {ReturnReel, DURATION_IN_FRAMES as RETURN_FRAMES} from './ReturnReel';
import {ClarityReel, DURATION_IN_FRAMES as CLARITY_FRAMES} from './ClarityReel';
import {BellReel, DURATION_IN_FRAMES as BELL_FRAMES} from './BellReel';
import {CageReel, DURATION_IN_FRAMES as CAGE_FRAMES} from './CageReel';
import {ChequeReel, DURATION_IN_FRAMES as CHEQUE_FRAMES} from './ChequeReel';
import {MicronReel, DURATION_IN_FRAMES as MICRON_FRAMES} from './MicronReel';
import {DieselReel, DURATION_IN_FRAMES as DIESEL_FRAMES} from './DieselReel';
import {JobsReel, DURATION_IN_FRAMES as JOBS_FRAMES} from './JobsReel';
import {SpacexReel, DURATION_IN_FRAMES as SPACEX_FRAMES} from './SpacexReel';
import {LandlordReel, DURATION_IN_FRAMES as LANDLORD_FRAMES} from './LandlordReel';
import {TeslaReel, DURATION_IN_FRAMES as TESLA_FRAMES} from './TeslaReel';
import {BalticReel, DURATION_IN_FRAMES as BALTIC_FRAMES} from './BalticReel';
import {MortgageReel, DURATION_IN_FRAMES as MORTGAGE_FRAMES} from './MortgageReel';
import {CondoReel, DURATION_IN_FRAMES as CONDO_FRAMES} from './CondoReel';
import {FeldbergReel, DURATION_IN_FRAMES as FELDBERG_FRAMES} from './FeldbergReel';
import {WesterlyReel, DURATION_IN_FRAMES as WESTERLY_FRAMES} from './WesterlyReel';
import {TariffReel, DURATION_IN_FRAMES as TARIFF_FRAMES} from './TariffReel';
import {DiggerReel, DURATION_IN_FRAMES as DIGGER_FRAMES} from './DiggerReel';
import {NikkeiReel, DURATION_IN_FRAMES as NIKKEI_FRAMES} from './NikkeiReel';
import {JaecooReel, DURATION_IN_FRAMES as JAECOO_FRAMES} from './JaecooReel';
import {HedgeReel, DURATION_IN_FRAMES as HEDGE_FRAMES} from './HedgeReel';
import {SilenceReel, DURATION_IN_FRAMES as SILENCE_FRAMES} from './SilenceReel';
import {CoverupReel, DURATION_IN_FRAMES as COVERUP_FRAMES} from './CoverupReel';
import {ScamReel, DURATION_IN_FRAMES as SCAM_FRAMES} from './ScamReel';
import {NoteReel, DURATION_IN_FRAMES as NOTE_FRAMES} from './NoteReel';
import {DelayReel, DURATION_IN_FRAMES as DELAY_FRAMES} from './DelayReel';
import {BetReel, DURATION_IN_FRAMES as BET_FRAMES} from './BetReel';
import {StarlinkReel, DURATION_IN_FRAMES as STARLINK_FRAMES} from './StarlinkReel';
import {PlaystationReel, DURATION_IN_FRAMES as PLAYSTATION_FRAMES} from './PlaystationReel';
import {OilReel, DURATION_IN_FRAMES as OIL_FRAMES} from './OilReel';
import {OnePctReel, DURATION_IN_FRAMES as ONEPCT_FRAMES} from './OnePctReel';
import {CostaReel, DURATION_IN_FRAMES as COSTA_FRAMES} from './CostaReel';
import {RulebookReel, DURATION_IN_FRAMES as RULEBOOK_FRAMES} from './RulebookReel';
import {PaperReel, DURATION_IN_FRAMES as PAPER_FRAMES} from './PaperReel';
import {ConcreteReel, DURATION_IN_FRAMES as CONCRETE_FRAMES} from './ConcreteReel';
import {OptoutReel, DURATION_IN_FRAMES as OPTOUT_FRAMES} from './OptoutReel';
import {CarveryReel, DURATION_IN_FRAMES as CARVERY_FRAMES} from './CarveryReel';
import {TwiceReel, DURATION_IN_FRAMES as TWICE_FRAMES} from './TwiceReel';
import {CargoReel, DURATION_IN_FRAMES as CARGO_FRAMES} from './CargoReel';
import {CentsReel, DURATION_IN_FRAMES as CENTS_FRAMES} from './CentsReel';
import {PumpReel, DURATION_IN_FRAMES as PUMP_FRAMES} from './PumpReel';
import {TicketReel, DURATION_IN_FRAMES as TICKET_FRAMES} from './TicketReel';
import {EscapeReel, DURATION_IN_FRAMES as ESCAPE_FRAMES} from './EscapeReel';
import {CounterReel, DURATION_IN_FRAMES as COUNTER_FRAMES} from './CounterReel';
import {BridgeReel, DURATION_IN_FRAMES as BRIDGE_FRAMES} from './BridgeReel';
import {ForgivenReel, DURATION_IN_FRAMES as FORGIVEN_FRAMES} from './ForgivenReel';
import {DegraderReel, DURATION_IN_FRAMES as DEGRADER_FRAMES} from './DegraderReel';
import {AccountReel, DURATION_IN_FRAMES as ACCOUNT_FRAMES} from './AccountReel';
import {MetricReel, DURATION_IN_FRAMES as METRIC_FRAMES} from './MetricReel';
import {DropReel, DURATION_IN_FRAMES as DROP_FRAMES} from './DropReel';
import {AssetReel, DURATION_IN_FRAMES as ASSET_FRAMES} from './AssetReel';
import {StraitReel, DURATION_IN_FRAMES as STRAIT_FRAMES} from './StraitReel';
import {BillReel, DURATION_IN_FRAMES as BILL_FRAMES} from './BillReel';
import {SpiralReel, DURATION_IN_FRAMES as SPIRAL_FRAMES} from './SpiralReel';
import {ConsoleReel, DURATION_IN_FRAMES as CONSOLE_FRAMES} from './ConsoleReel';
import {BuyoutReel, DURATION_IN_FRAMES as BUYOUT_FRAMES} from './BuyoutReel';
import {ShareReel, DURATION_IN_FRAMES as SHARE_FRAMES} from './ShareReel';
import {WithdrawalReel, DURATION_IN_FRAMES as WITHDRAWAL_FRAMES} from './WithdrawalReel';
import {ConstraintReel, DURATION_IN_FRAMES as CONSTRAINT_FRAMES} from './ConstraintReel';
import {ScarcityReel, DURATION_IN_FRAMES as SCARCITY_FRAMES} from './ScarcityReel';
import {WarehouseReel, DURATION_IN_FRAMES as WAREHOUSE_FRAMES} from './WarehouseReel';
import {HalfReel, DURATION_IN_FRAMES as HALF_FRAMES} from './HalfReel';
import {HavenReel, DURATION_IN_FRAMES as HAVEN_FRAMES} from './HavenReel';
import {SurvivorReel, DURATION_IN_FRAMES as SURVIVOR_FRAMES} from './SurvivorReel';
import {MetaReel, DURATION_IN_FRAMES as META_FRAMES} from './MetaReel';
import {SteamReel, DURATION_IN_FRAMES as STEAM_FRAMES} from './SteamReel';
import {UniteReel, DURATION_IN_FRAMES as UNITE_FRAMES} from './UniteReel';
import {AmocReel, DURATION_IN_FRAMES as AMOC_FRAMES} from './AmocReel';
import {CorridorReel, DURATION_IN_FRAMES as CORRIDOR_FRAMES} from './CorridorReel';
import {SuperbugReel, DURATION_IN_FRAMES as SUPERBUG_FRAMES} from './SuperbugReel';
import {EbolaReel, DURATION_IN_FRAMES as EBOLA_FRAMES} from './EbolaReel';
import {GenieReel, DURATION_IN_FRAMES as GENIE_FRAMES} from './GenieReel';
import {ChipReel, DURATION_IN_FRAMES as CHIP_FRAMES} from './ChipReel';
import {PolymarketReel, DURATION_IN_FRAMES as POLY_FRAMES} from './PolymarketReel';
import {AmazonAiReel, DURATION_IN_FRAMES as AZAI_FRAMES} from './AmazonAiReel';
import {IntelReel, DURATION_IN_FRAMES as INTEL_FRAMES} from './IntelReel';
import {PixoReel, DURATION_IN_FRAMES as PIXO_FRAMES} from './PixoReel';
import {MeltdownReel, DURATION_IN_FRAMES as MELT_FRAMES} from './MeltdownReel';
import {MiamiReel, DURATION_IN_FRAMES as MIAMI_FRAMES} from './MiamiReel';
import {SocSecReel, DURATION_IN_FRAMES as SOCSEC_FRAMES} from './SocSecReel';
import {FreezerReel, DURATION_IN_FRAMES as FREEZER_FRAMES} from './FreezerReel';
import {DefectReel, DURATION_IN_FRAMES as DEFECT_FRAMES} from './DefectReel';
import {StormReel, DURATION_IN_FRAMES as STORM_FRAMES} from './StormReel';
import {TokenReel, DURATION_IN_FRAMES as TOKEN_FRAMES} from './TokenReel';
import {PrepReel, DURATION_IN_FRAMES as PREP_FRAMES} from './PrepReel';
import {DualReel, DURATION_IN_FRAMES as DUAL_FRAMES} from './DualReel';
import {VoyagerReel, DURATION_IN_FRAMES as VOYAGER_FRAMES} from './VoyagerReel';
import {CarrierReel, DURATION_IN_FRAMES as CARRIER_FRAMES} from './CarrierReel';
import {AmdReel, DURATION_IN_FRAMES as AMD_FRAMES} from './AmdReel';
import {ChinaReel, DURATION_IN_FRAMES as CHINA_FRAMES} from './ChinaReel';
import {SellReel, DURATION_IN_FRAMES as SELL_FRAMES} from './SellReel';
import {RoboticsReel, DURATION_IN_FRAMES as ROBOTICS_FRAMES} from './RoboticsReel';
import {SelloffReel, DURATION_IN_FRAMES as SELLOFF_FRAMES} from './SelloffReel';
import {PivotReel, DURATION_IN_FRAMES as PIVOT_FRAMES} from './PivotReel';
import {BacklashReel, DURATION_IN_FRAMES as BACKLASH_FRAMES} from './BacklashReel';
import {RecordReel, DURATION_IN_FRAMES as RECORD_FRAMES} from './RecordReel';
import {ScandalReel, DURATION_IN_FRAMES as SCANDAL_FRAMES} from './ScandalReel';
import {CrudeReel, DURATION_IN_FRAMES as CRUDE_FRAMES} from './CrudeReel';
import {ChipWarReel, DURATION_IN_FRAMES as CHIPWAR_FRAMES} from './ChipWarReel';
import {PressureReel, DURATION_IN_FRAMES as PRESSURE_FRAMES} from './PressureReel';
import {FuelReel, DURATION_IN_FRAMES as FUEL_FRAMES} from './FuelReel';
import {FedReel, DURATION_IN_FRAMES as FED_FRAMES} from './FedReel';
import {SurplusReel, DURATION_IN_FRAMES as SURPLUS_FRAMES} from './SurplusReel';
import {GtaReel, DURATION_IN_FRAMES as GTA_FRAMES} from './GtaReel';
import {DoomReel, DURATION_IN_FRAMES as DOOM_FRAMES} from './DoomReel';
import {TourReel, DURATION_IN_FRAMES as TOUR_FRAMES} from './TourReel';
import {CrwvReel, DURATION_IN_FRAMES as CRWV_FRAMES} from './CrwvReel';
import {OustReel, DURATION_IN_FRAMES as OUST_FRAMES} from './OustReel';
import {RotationReel, DURATION_IN_FRAMES as ROTATION_FRAMES} from './RotationReel';
import {ReinventReel, DURATION_IN_FRAMES as REINVENT_FRAMES} from './ReinventReel';
import {OutageReel, DURATION_IN_FRAMES as OUTAGE_FRAMES} from './OutageReel';
import {McGuinnReel, DURATION_IN_FRAMES as MCGUINN_FRAMES} from './McGuinnReel';
import {TargetReel, DURATION_IN_FRAMES as TARGET_FRAMES} from './TargetReel';
import {ComebackReel, DURATION_IN_FRAMES as COMEBACK_FRAMES} from './ComebackReel';
import {SlideReel, DURATION_IN_FRAMES as SLIDE_FRAMES} from './SlideReel';
import {PaidReel, DURATION_IN_FRAMES as PAID_FRAMES} from './PaidReel';
import {LeasebackReel, DURATION_IN_FRAMES as LEASEBACK_FRAMES} from './LeasebackReel';
import {StarshipReel, DURATION_IN_FRAMES as STARSHIP_FRAMES} from './StarshipReel';
import {StressReel, DURATION_IN_FRAMES as STRESS_FRAMES} from './StressReel';
import {BanReel, DURATION_IN_FRAMES as BAN_FRAMES} from './BanReel';
import {IpoReel, DURATION_IN_FRAMES as IPO_FRAMES} from './IpoReel';
import {SqueezeReel, DURATION_IN_FRAMES as SQUEEZE_FRAMES} from './SqueezeReel';
import {FadeReel, DURATION_IN_FRAMES as FADE_FRAMES} from './FadeReel';
import {LeverageReel, DURATION_IN_FRAMES as LEVERAGE_FRAMES} from './LeverageReel';
import {PricedReel, DURATION_IN_FRAMES as PRICED_FRAMES} from './PricedReel';
import {BattleReel, DURATION_IN_FRAMES as BATTLE_FRAMES} from './BattleReel';
import {BounceReel, DURATION_IN_FRAMES as BOUNCE_FRAMES} from './BounceReel';
import {AckmanReel, DURATION_IN_FRAMES as ACKMAN_FRAMES} from './AckmanReel';
import {GlutReel, DURATION_IN_FRAMES as GLUT_FRAMES} from './GlutReel';
import {OverhangReel, DURATION_IN_FRAMES as OVERHANG_FRAMES} from './OverhangReel';
import {EmpireReel, DURATION_IN_FRAMES as EMPIRE_FRAMES} from './EmpireReel';
import {LightReel, DURATION_IN_FRAMES as LIGHT_FRAMES} from './LightReel';
import {ForeverReel, DURATION_IN_FRAMES as FOREVER_FRAMES} from './ForeverReel';
import {AskReel, DURATION_IN_FRAMES as ASK_FRAMES} from './AskReel';
import {DebtReel, DURATION_IN_FRAMES as DEBT_FRAMES} from './DebtReel';
import {ListingReel, DURATION_IN_FRAMES as LISTING_FRAMES} from './ListingReel';
import {RaiseReel, DURATION_IN_FRAMES as RAISE_FRAMES} from './RaiseReel';
import {FieldReel, DURATION_IN_FRAMES as FIELD_FRAMES} from './FieldReel';
import {PensionReel, DURATION_IN_FRAMES as PENSION_FRAMES} from './PensionReel';
import {LogoStill} from './Logo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StorageUnit"
        component={StorageVideo}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="YahooReel"
        component={YahooReel}
        durationInFrames={YAHOO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CarWashReel"
        component={CarWashReel}
        durationInFrames={CARWASH_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AttReel"
        component={AttReel}
        durationInFrames={ATT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OwnershipReel"
        component={OwnershipReel}
        durationInFrames={OWNERSHIP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LaundromatReel"
        component={LaundromatReel}
        durationInFrames={LAUNDROMAT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="InflationReel"
        component={InflationReel}
        durationInFrames={INFLATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SciReel"
        component={SciReel}
        durationInFrames={SCI_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CertainReel"
        component={CertainReel}
        durationInFrames={CERTAIN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DragReel"
        component={DragReel}
        durationInFrames={DRAG_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MonthsReel"
        component={MonthsReel}
        durationInFrames={MONTHS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MajorReel"
        component={MajorReel}
        durationInFrames={MAJOR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MinimumReel"
        component={MinimumReel}
        durationInFrames={MINIMUM_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HeirsReel"
        component={HeirsReel}
        durationInFrames={HEIRS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SafeReel"
        component={SafeReel}
        durationInFrames={SAFE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="QuibiReel"
        component={QuibiReel}
        durationInFrames={QUIBI_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WasteReel"
        component={WasteReel}
        durationInFrames={WASTE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LifetimeReel"
        component={LifetimeReel}
        durationInFrames={LIFETIME_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PestReel"
        component={PestReel}
        durationInFrames={PEST_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ParcReel"
        component={ParcReel}
        durationInFrames={PARC_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RefundReel"
        component={RefundReel}
        durationInFrames={REFUND_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CintasReel"
        component={CintasReel}
        durationInFrames={CINTAS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ToysReel"
        component={ToysReel}
        durationInFrames={TOYS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PayFirstReel"
        component={PayFirstReel}
        durationInFrames={PAYFIRST_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VulcanReel"
        component={VulcanReel}
        durationInFrames={VULCAN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SearsReel"
        component={SearsReel}
        durationInFrames={SEARS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FeeReel"
        component={FeeReel}
        durationInFrames={FEE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FastenalReel"
        component={FastenalReel}
        durationInFrames={FASTENAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="QwiksterReel"
        component={QwiksterReel}
        durationInFrames={QWIKSTER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MillionaireReel"
        component={MillionaireReel}
        durationInFrames={MILLIONAIRE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WaterReel"
        component={WaterReel}
        durationInFrames={WATER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CokeReel"
        component={CokeReel}
        durationInFrames={COKE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RatioReel"
        component={RatioReel}
        durationInFrames={RATIO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LabelReel"
        component={LabelReel}
        durationInFrames={LABEL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PhantomReel"
        component={PhantomReel}
        durationInFrames={PHANTOM_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AmazonReel"
        component={AmazonReel}
        durationInFrames={AMAZON_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BlockbusterReel"
        component={BlockbusterReel}
        durationInFrames={BLOCK_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DriftReel"
        component={DriftReel}
        durationInFrames={DRIFT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AwsReel"
        component={AwsReel}
        durationInFrames={AWS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ToyReel"
        component={ToyReel}
        durationInFrames={TOY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SaverReel"
        component={SaverReel}
        durationInFrames={SAVER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MarginReel"
        component={MarginReel}
        durationInFrames={MARGIN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LotteryReel"
        component={LotteryReel}
        durationInFrames={LOTTERY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BottleReel"
        component={BottleReel}
        durationInFrames={BOTTLE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="KodakReel"
        component={KodakReel}
        durationInFrames={KODAK_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CullReel"
        component={CullReel}
        durationInFrames={CULL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RunwayReel"
        component={RunwayReel}
        durationInFrames={RUNWAY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SpreadReel"
        component={SpreadReel}
        durationInFrames={SPREAD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VendReel"
        component={VendReel}
        durationInFrames={VEND_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ExciteReel"
        component={ExciteReel}
        durationInFrames={EXCITE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HoursReel"
        component={HoursReel}
        durationInFrames={HOURS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="IndexReel"
        component={IndexReel}
        durationInFrames={INDEX_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LeaseReel"
        component={LeaseReel}
        durationInFrames={LEASE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OwnersReel"
        component={OwnersReel}
        durationInFrames={OWNERS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RentReel"
        component={RentReel}
        durationInFrames={RENT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SudsReel"
        component={SudsReel}
        durationInFrames={SUDS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DrawReel"
        component={DrawReel}
        durationInFrames={DRAW_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="KeepReel"
        component={KeepReel}
        durationInFrames={KEEP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BlackberryReel"
        component={BlackberryReel}
        durationInFrames={BLACKBERRY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SanitationReel"
        component={SanitationReel}
        durationInFrames={SANITATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ActiveReel"
        component={ActiveReel}
        durationInFrames={ACTIVE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HeadstartReel"
        component={HeadstartReel}
        durationInFrames={HEADSTART_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BrandReel"
        component={BrandReel}
        durationInFrames={BRAND_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NokiaReel"
        component={NokiaReel}
        durationInFrames={NOKIA_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PalletReel"
        component={PalletReel}
        durationInFrames={PALLET_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DepreciationReel"
        component={DepreciationReel}
        durationInFrames={DEPRECIATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="GoldReel"
        component={GoldReel}
        durationInFrames={GOLD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BordersReel"
        component={BordersReel}
        durationInFrames={BORDERS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RevenueReel"
        component={RevenueReel}
        durationInFrames={REVENUE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OutputReel"
        component={OutputReel}
        durationInFrames={OUTPUT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="GrindReel"
        component={GrindReel}
        durationInFrames={GRIND_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PerHourReel"
        component={PerHourReel}
        durationInFrames={PERHOUR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HardestReel"
        component={HardestReel}
        durationInFrames={HARDEST_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CapitalReel"
        component={CapitalReel}
        durationInFrames={CAPITAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StillReel"
        component={StillReel}
        durationInFrames={STILL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ShedReel"
        component={ShedReel}
        durationInFrames={SHED_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PaymentReel"
        component={PaymentReel}
        durationInFrames={PAYMENT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NeverstopReel"
        component={NeverstopReel}
        durationInFrames={NEVERSTOP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WonderReel"
        component={WonderReel}
        durationInFrames={WONDER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RallyReel"
        component={RallyReel}
        durationInFrames={RALLY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NumbersReel"
        component={NumbersReel}
        durationInFrames={NUMBERS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SpeedReel"
        component={SpeedReel}
        durationInFrames={SPEED_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NestReel"
        component={NestReel}
        durationInFrames={NEST_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CeilingReel"
        component={CeilingReel}
        durationInFrames={CEILING_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MattressReel"
        component={MattressReel}
        durationInFrames={MATTRESS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="GroundReel"
        component={GroundReel}
        durationInFrames={GROUND_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="UglyReel"
        component={UglyReel}
        durationInFrames={UGLY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ForecastReel"
        component={ForecastReel}
        durationInFrames={FORECAST_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PassiveReel"
        component={PassiveReel}
        durationInFrames={PASSIVE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WaitReel"
        component={WaitReel}
        durationInFrames={WAIT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PremiumReel"
        component={PremiumReel}
        durationInFrames={PREMIUM_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ThroneReel"
        component={ThroneReel}
        durationInFrames={THRONE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PoolReel"
        component={PoolReel}
        durationInFrames={POOL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NewCarReel"
        component={NewCarReel}
        durationInFrames={NEWCAR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VaultReel"
        component={VaultReel}
        durationInFrames={VAULT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VendorReel"
        component={VendorReel}
        durationInFrames={VENDOR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RealReel"
        component={RealReel}
        durationInFrames={REAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WantedReel"
        component={WantedReel}
        durationInFrames={WANTED_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AutopayReel"
        component={AutopayReel}
        durationInFrames={AUTOPAY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TuitionReel"
        component={TuitionReel}
        durationInFrames={TUITION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ReturnReel"
        component={ReturnReel}
        durationInFrames={RETURN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ClarityReel"
        component={ClarityReel}
        durationInFrames={CLARITY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BellReel"
        component={BellReel}
        durationInFrames={BELL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CageReel"
        component={CageReel}
        durationInFrames={CAGE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ChequeReel"
        component={ChequeReel}
        durationInFrames={CHEQUE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MicronReel"
        component={MicronReel}
        durationInFrames={MICRON_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DieselReel"
        component={DieselReel}
        durationInFrames={DIESEL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="JobsReel"
        component={JobsReel}
        durationInFrames={JOBS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SpacexReel"
        component={SpacexReel}
        durationInFrames={SPACEX_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LandlordReel"
        component={LandlordReel}
        durationInFrames={LANDLORD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TeslaReel"
        component={TeslaReel}
        durationInFrames={TESLA_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BalticReel"
        component={BalticReel}
        durationInFrames={BALTIC_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MortgageReel"
        component={MortgageReel}
        durationInFrames={MORTGAGE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CondoReel"
        component={CondoReel}
        durationInFrames={CONDO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FeldbergReel"
        component={FeldbergReel}
        durationInFrames={FELDBERG_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WesterlyReel"
        component={WesterlyReel}
        durationInFrames={WESTERLY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TariffReel"
        component={TariffReel}
        durationInFrames={TARIFF_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DiggerReel"
        component={DiggerReel}
        durationInFrames={DIGGER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NikkeiReel"
        component={NikkeiReel}
        durationInFrames={NIKKEI_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="JaecooReel"
        component={JaecooReel}
        durationInFrames={JAECOO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HedgeReel"
        component={HedgeReel}
        durationInFrames={HEDGE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SilenceReel"
        component={SilenceReel}
        durationInFrames={SILENCE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CoverupReel"
        component={CoverupReel}
        durationInFrames={COVERUP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ScamReel"
        component={ScamReel}
        durationInFrames={SCAM_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NoteReel"
        component={NoteReel}
        durationInFrames={NOTE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DelayReel"
        component={DelayReel}
        durationInFrames={DELAY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BetReel"
        component={BetReel}
        durationInFrames={BET_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StarlinkReel"
        component={StarlinkReel}
        durationInFrames={STARLINK_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PlaystationReel"
        component={PlaystationReel}
        durationInFrames={PLAYSTATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OilReel"
        component={OilReel}
        durationInFrames={OIL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OnePctReel"
        component={OnePctReel}
        durationInFrames={ONEPCT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CostaReel"
        component={CostaReel}
        durationInFrames={COSTA_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RulebookReel"
        component={RulebookReel}
        durationInFrames={RULEBOOK_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PaperReel"
        component={PaperReel}
        durationInFrames={PAPER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ConcreteReel"
        component={ConcreteReel}
        durationInFrames={CONCRETE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OptoutReel"
        component={OptoutReel}
        durationInFrames={OPTOUT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CarveryReel"
        component={CarveryReel}
        durationInFrames={CARVERY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TwiceReel"
        component={TwiceReel}
        durationInFrames={TWICE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CargoReel"
        component={CargoReel}
        durationInFrames={CARGO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CentsReel"
        component={CentsReel}
        durationInFrames={CENTS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PumpReel"
        component={PumpReel}
        durationInFrames={PUMP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TicketReel"
        component={TicketReel}
        durationInFrames={TICKET_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="EscapeReel"
        component={EscapeReel}
        durationInFrames={ESCAPE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CounterReel"
        component={CounterReel}
        durationInFrames={COUNTER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BridgeReel"
        component={BridgeReel}
        durationInFrames={BRIDGE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ForgivenReel"
        component={ForgivenReel}
        durationInFrames={FORGIVEN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DegraderReel"
        component={DegraderReel}
        durationInFrames={DEGRADER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AccountReel"
        component={AccountReel}
        durationInFrames={ACCOUNT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MetricReel"
        component={MetricReel}
        durationInFrames={METRIC_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DropReel"
        component={DropReel}
        durationInFrames={DROP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AssetReel"
        component={AssetReel}
        durationInFrames={ASSET_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StraitReel"
        component={StraitReel}
        durationInFrames={STRAIT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BillReel"
        component={BillReel}
        durationInFrames={BILL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SpiralReel"
        component={SpiralReel}
        durationInFrames={SPIRAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ConsoleReel"
        component={ConsoleReel}
        durationInFrames={CONSOLE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BuyoutReel"
        component={BuyoutReel}
        durationInFrames={BUYOUT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ShareReel"
        component={ShareReel}
        durationInFrames={SHARE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WithdrawalReel"
        component={WithdrawalReel}
        durationInFrames={WITHDRAWAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ConstraintReel"
        component={ConstraintReel}
        durationInFrames={CONSTRAINT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ScarcityReel"
        component={ScarcityReel}
        durationInFrames={SCARCITY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="WarehouseReel"
        component={WarehouseReel}
        durationInFrames={WAREHOUSE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HalfReel"
        component={HalfReel}
        durationInFrames={HALF_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="HavenReel"
        component={HavenReel}
        durationInFrames={HAVEN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SurvivorReel"
        component={SurvivorReel}
        durationInFrames={SURVIVOR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MetaReel"
        component={MetaReel}
        durationInFrames={META_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SteamReel"
        component={SteamReel}
        durationInFrames={STEAM_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="UniteReel"
        component={UniteReel}
        durationInFrames={UNITE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AmocReel"
        component={AmocReel}
        durationInFrames={AMOC_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CorridorReel"
        component={CorridorReel}
        durationInFrames={CORRIDOR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SuperbugReel"
        component={SuperbugReel}
        durationInFrames={SUPERBUG_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="EbolaReel"
        component={EbolaReel}
        durationInFrames={EBOLA_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="GenieReel"
        component={GenieReel}
        durationInFrames={GENIE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ChipReel"
        component={ChipReel}
        durationInFrames={CHIP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PolymarketReel"
        component={PolymarketReel}
        durationInFrames={POLY_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AmazonAiReel"
        component={AmazonAiReel}
        durationInFrames={AZAI_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="IntelReel"
        component={IntelReel}
        durationInFrames={INTEL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PixoReel"
        component={PixoReel}
        durationInFrames={PIXO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MeltdownReel"
        component={MeltdownReel}
        durationInFrames={MELT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="MiamiReel"
        component={MiamiReel}
        durationInFrames={MIAMI_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SocSecReel"
        component={SocSecReel}
        durationInFrames={SOCSEC_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FreezerReel"
        component={FreezerReel}
        durationInFrames={FREEZER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DefectReel"
        component={DefectReel}
        durationInFrames={DEFECT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StormReel"
        component={StormReel}
        durationInFrames={STORM_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TokenReel"
        component={TokenReel}
        durationInFrames={TOKEN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PrepReel"
        component={PrepReel}
        durationInFrames={PREP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DualReel"
        component={DualReel}
        durationInFrames={DUAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="VoyagerReel"
        component={VoyagerReel}
        durationInFrames={VOYAGER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CarrierReel"
        component={CarrierReel}
        durationInFrames={CARRIER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AmdReel"
        component={AmdReel}
        durationInFrames={AMD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ChinaReel"
        component={ChinaReel}
        durationInFrames={CHINA_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SellReel"
        component={SellReel}
        durationInFrames={SELL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RoboticsReel"
        component={RoboticsReel}
        durationInFrames={ROBOTICS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SelloffReel"
        component={SelloffReel}
        durationInFrames={SELLOFF_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PivotReel"
        component={PivotReel}
        durationInFrames={PIVOT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BacklashReel"
        component={BacklashReel}
        durationInFrames={BACKLASH_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RecordReel"
        component={RecordReel}
        durationInFrames={RECORD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ScandalReel"
        component={ScandalReel}
        durationInFrames={SCANDAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CrudeReel"
        component={CrudeReel}
        durationInFrames={CRUDE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ChipWarReel"
        component={ChipWarReel}
        durationInFrames={CHIPWAR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PressureReel"
        component={PressureReel}
        durationInFrames={PRESSURE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FuelReel"
        component={FuelReel}
        durationInFrames={FUEL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FedReel"
        component={FedReel}
        durationInFrames={FED_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SurplusReel"
        component={SurplusReel}
        durationInFrames={SURPLUS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="GtaReel"
        component={GtaReel}
        durationInFrames={GTA_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DoomReel"
        component={DoomReel}
        durationInFrames={DOOM_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TourReel"
        component={TourReel}
        durationInFrames={TOUR_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="CrwvReel"
        component={CrwvReel}
        durationInFrames={CRWV_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OustReel"
        component={OustReel}
        durationInFrames={OUST_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RotationReel"
        component={RotationReel}
        durationInFrames={ROTATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ReinventReel"
        component={ReinventReel}
        durationInFrames={REINVENT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OutageReel"
        component={OutageReel}
        durationInFrames={OUTAGE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="McGuinnReel"
        component={McGuinnReel}
        durationInFrames={MCGUINN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="TargetReel"
        component={TargetReel}
        durationInFrames={TARGET_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ComebackReel"
        component={ComebackReel}
        durationInFrames={COMEBACK_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SlideReel"
        component={SlideReel}
        durationInFrames={SLIDE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PaidReel"
        component={PaidReel}
        durationInFrames={PAID_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LeasebackReel"
        component={LeasebackReel}
        durationInFrames={LEASEBACK_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StarshipReel"
        component={StarshipReel}
        durationInFrames={STARSHIP_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="StressReel"
        component={StressReel}
        durationInFrames={STRESS_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BanReel"
        component={BanReel}
        durationInFrames={BAN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="IpoReel"
        component={IpoReel}
        durationInFrames={IPO_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="SqueezeReel"
        component={SqueezeReel}
        durationInFrames={SQUEEZE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FadeReel"
        component={FadeReel}
        durationInFrames={FADE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LeverageReel"
        component={LeverageReel}
        durationInFrames={LEVERAGE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PricedReel"
        component={PricedReel}
        durationInFrames={PRICED_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BattleReel"
        component={BattleReel}
        durationInFrames={BATTLE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="BounceReel"
        component={BounceReel}
        durationInFrames={BOUNCE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AckmanReel"
        component={AckmanReel}
        durationInFrames={ACKMAN_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="GlutReel"
        component={GlutReel}
        durationInFrames={GLUT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="OverhangReel"
        component={OverhangReel}
        durationInFrames={OVERHANG_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="EmpireReel"
        component={EmpireReel}
        durationInFrames={EMPIRE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="LightReel"
        component={LightReel}
        durationInFrames={LIGHT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ForeverReel"
        component={ForeverReel}
        durationInFrames={FOREVER_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="AskReel"
        component={AskReel}
        durationInFrames={ASK_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="DebtReel"
        component={DebtReel}
        durationInFrames={DEBT_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ListingReel"
        component={ListingReel}
        durationInFrames={LISTING_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="RaiseReel"
        component={RaiseReel}
        durationInFrames={RAISE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="FieldReel"
        component={FieldReel}
        durationInFrames={FIELD_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="PensionReel"
        component={PensionReel}
        durationInFrames={PENSION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      {/* Utility comp: render to a transparent PNG for the watermark. */}
      <Composition id="Logo" component={LogoStill} durationInFrames={1} fps={30} width={800} height={200} />
    </>
  );
};
