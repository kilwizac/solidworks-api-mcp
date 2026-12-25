---
type: method
interface: IDisplayDimension
member: GetWitnessLineGap
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [dimensions]
---

# IDisplayDimension.GetWitnessLineGap

Gets the gap of the specified dimension extension line.

## Signature

```csharp
System.Boolean GetWitnessLineGap(System.Int16 WitnessIndex, ref System.Boolean UseDoc, ref System.Double Gap)
```

The help page gives `Gap` and `UseDoc` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `WitnessIndex` (System.Int16): Index of the extension line whose gap to get
- `UseDoc` (System.Boolean): True if using the document default value of the gap, false if not (see Remarks)
- `Gap` (System.Double): Gap value in system units (see Remarks)

## Return Value

True if the operation succeeds, false if not

## Remarks

The UseDoc argument is dependent on the detailing standard. You can retrieve the document default value using the document-level user-preference swDetailingWitnessLineGap.

The Gap argument is the document default value if UseDoc is true; otherwise, the value returned is the locally set value.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get and Set Dimension Extension Lines Gap (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Dimension_Extension_Lines_Gaps_Example_VB.htm)

## See Also

- `IDisplayDimension.SetWitnessLineGap`
- `IView.GetDimensionInfo6`
- `IView.IGetDimensionInfo6`
