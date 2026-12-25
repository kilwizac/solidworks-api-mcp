---
type: method
interface: IGtolFrame
member: SetIndicator
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtolFrame.SetIndicator

Sets the indicator border type, tolerance type, and datum at the specified indicator index on the right side of this Gtol frame.

## Signature

```csharp
System.Boolean SetIndicator(System.Int32 IndicatorIndex, System.Int32 BorderType, System.Int32 TolType, System.String Datum)
```

## Parameters

- `IndicatorIndex` (System.Int32): One-based index of Gtol frame indicator to set
- `BorderType` (System.Int32): Type of border as defined by swGtolIndicatorBorderType_e
- `TolType` (System.Int32): Tolerance type as defined by swGtolGeomCharSymbol_e (see Remarks)
- `Datum` (System.String): Datum feature symbol that refers to the BorderType

## Return Value

True if indicator successfully set, false if not

## Remarks

Before calling this method, use IGtolFrame:GetIndicatorCount to determine IndicatorIndex.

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
