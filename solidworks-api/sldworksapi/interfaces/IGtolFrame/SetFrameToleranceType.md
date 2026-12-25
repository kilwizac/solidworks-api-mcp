---
type: method
interface: IGtolFrame
member: SetFrameToleranceType
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtolFrame.SetFrameToleranceType

Sets the tolerance type for this Gtol frame.

## Signature

```csharp
System.Boolean SetFrameToleranceType(System.Int32 TolType)
```

## Parameters

- `TolType` (System.Int32): Tolerance type as defined by swGtolGeomCharSymbol_e (see Remarks)

## Return Value

True if Gtol frame tolerance type successfully set, false if not

## Remarks

TolType may be one of only swGtolGeomCharSymbol_e.:
- swGcsANG
- swGcsPARALLEL
- swGcsPERP
- swGcsCIRCRUNOUT
- swGcsSYMMETRY

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)
