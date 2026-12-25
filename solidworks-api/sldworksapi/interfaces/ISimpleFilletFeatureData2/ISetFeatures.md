---
type: method
interface: ISimpleFilletFeatureData2
member: ISetFeatures
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.ISetFeatures

Sets the features on which to create a simple radius fillet.

## Signature

```csharp
void ISetFeatures(System.Int32 Count, ref Feature FeatList)
```

## Parameters

- `Count` (System.Int32): Number of features
- `FeatList` (Feature):

  - in-process, unmanaged C++: Pointer to an array of features of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.GetFeatureCount`
- `ISimpleFilletFeatureData2.IGetFeatures`
- `ISimpleFilletFeatureData2.Features`
