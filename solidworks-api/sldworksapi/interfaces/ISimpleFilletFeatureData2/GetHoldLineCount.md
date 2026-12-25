---
type: method
interface: ISimpleFilletFeatureData2
member: GetHoldLineCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.GetHoldLineCount

Gets the number of hold lines (boundaries) for a face blend fillet feature.

## Signature

```csharp
System.Int32 GetHoldLineCount()
```

## Return Value

Number of hold lines

## Remarks

Call this method before calling ISimpleFilletFeatureData::IGetHoldLines to get the size of the array for that method.

This method corresponds to the Hold lines selection box available when creating face-blend fillets. See the SOLIDWORKS Help for more information about face-blend fillets and hold lines.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.ISetHoldLines`
- `ISimpleFilletFeatureData2.HoldLines`
- `ISimpleFilletFeatureData2.CurvatureContinuous`
- `ISimpleFilletFeatureData2.HelpPoint`
