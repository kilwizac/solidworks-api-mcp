---
type: enum
name: swSensorType_e
docset: swconst
member_count: 5
categories: [constants]
---

# swSensorType_e

Types of sensor.

## Values

| Member | Value | Description |
|---|---|---|
| `swSensorDimension` | 2 | Measurement (dimension) sensor |
| `swSensorInterfaceDetection` | 3 | Interference detection sensor; Obsolete |
| `swSensorMassProperty` | 1 | Obsolete |
| `swSensorProximity` | 5 | Obsolete |
| `swSensorSimulation` | 0 | Obsolete |

## Remarks

As of SOLIDWORKS 2009 SP02, only sensors of type swSensorDimension are supported. Non-dimension measurement sensors (=4) and all of the other sensor types are no longer supported.
