---
type: method
interface: ISldWorks
member: GetSearchFolders
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.GetSearchFolders

Gets the current folder search path as shown in Tools > Options > System Options > File Locations > Show folders for > Referenced Documents.

## Signature

```csharp
System.String GetSearchFolders(System.Int32 FolderType)
```

## Parameters

- `FolderType` (System.Int32): Search folder type; the only type supported is swDocumentType; for an up-to-date listing, see swSearchFolderTypes_e

## Return Value

String containing all of the search folders; each search folder is separated by a semicolon

## Remarks

Search folder settings are ignored unless Tools > Options > System Options > External References > Search file locations for external references is selected. To get and set Search file locations for external references in the SOLIDWORKS API, use swUserPreferenceToggle_e.swUseFolderSearchRules with ISldWorks::GetUserPreferenceToggle and ISldWorks::SetUserPreferenceToggle, respectively.

## Examples

- [Get and Set Search Folders (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Search_Folders_Example_VB.htm)
- [Get and Set Search Folders (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Search_Folders_Example_VBNET.htm)
- [Get and Set Search Folders (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Search_Folders_Example_CSharp.htm)

## See Also

- `ISldWorks.SetSearchFolders`
- `ISldWorks.GetDataFolder`
- `ISldWorks.SetMissingReferencePathName`
