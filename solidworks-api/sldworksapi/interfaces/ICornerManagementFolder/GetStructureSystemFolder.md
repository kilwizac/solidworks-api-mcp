---
type: method
interface: ICornerManagementFolder
member: GetStructureSystemFolder
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# ICornerManagementFolder.GetStructureSystemFolder

Gets the structure system folder containing this corner management folder.

## Signature

```csharp
System.Object GetStructureSystemFolder()
```

## Return Value

IFeature

## Remarks

After calling this method to get the IFeature, use IFeature::GetSpecificFeature2 to get an IStructureSystemFolder.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the ICornerManagementFolder examples.
