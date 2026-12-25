---
type: method
interface: IFeatureFolder
member: IGetFeatures
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features]
---

# IFeatureFolder.IGetFeatures

Gets the features in this feature folder.

## Signature

```csharp
Feature IGetFeatures(System.Int32 NumOfFeatures)
```

## Parameters

- `NumOfFeatures` (System.Int32): Number of features in the folder

## Return Value

- in-process, unmanaged C++: Pointer to an array of features

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IFeatureFolder::GetFeatureCount to populate NumOfFeatures.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IFeatureFolder.GetFeatures`
