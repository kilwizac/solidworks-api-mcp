---
type: method
interface: ISimpleFilletFeatureData2
member: IGetFeatures
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.IGetFeatures

Gets the features on which to create a simple radius fillet.

## Signature

```csharp
Feature IGetFeatures(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of features

## Return Value

- in-process, unmanaged C++: Pointer to an array of features of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISimpleFilletFeatureData2::GetFeatureCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.ISetFeatures`
- `ISimpleFilletFeatureData2.Features`
