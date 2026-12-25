---
type: method
interface: IFeatureManager
member: GetStructureSystemFolders
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IFeatureManager.GetStructureSystemFolders

Gets the structure system folders.

## Signature

```csharp
System.Object GetStructureSystemFolders()
```

## Return Value

Array of IFeatures

## Remarks

The features returned are IStructureSystemFolders. Use IFeature::GetSpecificFeature2 after calling this method to get the IStructureSystemFolders.

See the IStructureSystemFolder Remarks.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
