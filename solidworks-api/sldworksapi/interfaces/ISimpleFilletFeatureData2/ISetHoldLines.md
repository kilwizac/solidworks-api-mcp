---
type: method
interface: ISimpleFilletFeatureData2
member: ISetHoldLines
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.ISetHoldLines

Sets the hold lines (boundaries) for this face blend fillet feature.

## Signature

```csharp
void ISetHoldLines(System.Int32 Count, ref System.Object PList)
```

## Parameters

- `Count` (System.Int32): Number of hold lines
- `PList` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of hold lines of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

This method corresponds to the Hold lines selection box available when creating face-blend fillets. See the SOLIDWORKS Help for more information about face-blend fillets and hold lines.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.GetHoldLineCount`
- `ISimpleFilletFeatureData2.IGetHoldLines`
- `ISimpleFilletFeatureData2.HoldLines`
- `ISimpleFilletFeatureData2.CurvatureContinuous`
- `ISimpleFilletFeatureData2.HelpPoint`
