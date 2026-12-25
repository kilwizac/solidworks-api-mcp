---
type: method
interface: IFeature
member: ListExternalFileReferences2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, file-io]
---

# IFeature.ListExternalFileReferences2

Gets the names and statuses of the external references on the feature in a part or assembly.

## Signature

```csharp
void ListExternalFileReferences2(out System.Object ModelPathName, out System.Object ComponentPathName, out System.Object Feature, out System.Object DataType, out System.Object Status, out System.Object RefEntity, out System.Object FeatCom, out System.Int32 ConfigOption, out System.String ConfigName)
```

## Parameters

- `ModelPathName` (System.Object): Array of path names of documents
- `ComponentPathName` (System.Object): Array of path names of referenced components
- `Feature` (System.Object): Array of in-context items (sketches, features, and so on)
- `DataType` (System.Object): Array of data used to create the items (converted edge or face, converted or offset sketch entity, body, and so on)
- `Status` (System.Object): Array of statuses of external reference as defined in swExternalReferenceStatus_e
- `RefEntity` (System.Object): Array of actual items being used and the names of the documents that contain the items
- `FeatCom` (System.Object): Array of the names of the components in which the affected features exist; this information is only displayed when one or more RefEntity is in a different component in an assembly and does not apply to derived parts
- `ConfigOption` (System.Int32): Configuration option as defined by swExternalFileReferencesConfig_e
- `ConfigName` (System.String): Name of the configuration when ConfigOption is swExternalFileReferencesNamedConfig

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get External References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_VB.htm)
- [Get External References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_VBNET.htm)
- [Get External References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_External_References_Example_CSharp.htm)

## See Also

- `IFeature.ListExternalFileReferencesCount`
- `IFeature.UpdateExternalFileReferences`
- `IFeature.IListExternalFileReferences2`
- `IComponent2.IListExternalFileReferences2`
- `IComponent2.ListExternalFileReferences2`
- `IComponent2.ListExternalFileReferencesCount`
- `IComponent2.UpdateExternalFileReferences`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
- `IModelDocExtension.UpdateExternalFileReferences`
