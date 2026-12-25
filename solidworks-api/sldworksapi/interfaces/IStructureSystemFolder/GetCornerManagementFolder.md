---
type: method
interface: IStructureSystemFolder
member: GetCornerManagementFolder
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IStructureSystemFolder.GetCornerManagementFolder

Gets the corner management folder in this structure system folder.

## Signature

```csharp
System.Object GetCornerManagementFolder()
```

## Return Value

IFeature

## Remarks

After calling this method to get the IFeature, use IFeature::GetSpecificFeature2 to get an ICornerManagementFolder.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
