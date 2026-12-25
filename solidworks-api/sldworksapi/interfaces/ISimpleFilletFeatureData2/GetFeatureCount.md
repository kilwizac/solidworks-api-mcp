---
type: method
interface: ISimpleFilletFeatureData2
member: GetFeatureCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.GetFeatureCount

Gets the number of features on which to create a simple radius fillet.

## Signature

```csharp
System.Int32 GetFeatureCount()
```

## Return Value

Number of features

## Remarks

Call this method before calling ISimpleFilletFeatureData2::IGetFeatures to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.ISetFeatures`
- `ISimpleFilletFeatureData2.Features`
