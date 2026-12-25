---
type: method
interface: ISwAddinBroker
member: GetInferencePoints
returns: void
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ISwAddinBroker.GetInferencePoints

Gets one or more inference points from an add-in.

## Signature

```csharp
void GetInferencePoints(System.Object pDoc, System.Int32 SelPosX, System.Int32 SelPosY, System.Double Tolerance, System.Int32 Option, out System.Object InferPoints)
```

## Parameters

- `pDoc` (System.Object): SOLIDWORKS document
- `SelPosX` (System.Int32): x coordinate in screen space
- `SelPosY` (System.Int32): y coordinate in screen space
- `Tolerance` (System.Double): Distance within model space that inference points can exist
- `Option` (System.Int32): Options as defined in swPointInferenceBrokerOption_e
- `InferPoints` (System.Object): Array of doubles; each inference point returns its x,y,z coordinates

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
