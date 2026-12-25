---
type: method
interface: IGtolFrame
member: AddIndicator
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtolFrame.AddIndicator

Adds a tolerance indicator to the end of the list of indicators to the right of this Gtol frame.

## Signature

```csharp
System.Boolean AddIndicator(System.Int32 BorderType, System.Int32 TolType, System.String Datum)
```

## Parameters

- `BorderType` (System.Int32): Type of border as defined by swGtolIndicatorBorderType_e
- `TolType` (System.Int32): Tolerance type as defined by swGtolGeomCharSymbol_e (see Remarks)
- `Datum` (System.String): Datum feature symbol that refers to the BorderType

## Return Value

True if tolerance indicator successfully added, false if not

## Remarks

Tolerance indicators:
- define a tolerance zone within which a Gtol value applies.
- are shown to the right of the main frame, but to the left of any text box for the first frame.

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
