---
type: method
interface: IModelDoc2
member: GetExternalReferenceName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetExternalReferenceName

Gets the name of the externally referenced document (in the case of a join or mirrored part).

## Signature

```csharp
System.String GetExternalReferenceName()
```

## Return Value

Full path of referenced document or NULL

## Remarks

If the model document does not have an externally referenced document, a NULL string is returned.

This example shows how to get the names of any externally referenced document for the open model.

```
'------------------------------------------
Option Explicit
Sub main()
    Dim swApp                   As SldWorks.SldWorks
    Dim swModel                 As SldWorks.ModelDoc2

    Set swApp = Application.SldWorks
    Set swModel = swApp.ActiveDoc
    Debug.Print "File = " & swModel.GetPathName
    Debug.Print "  ExtRefName = " & swModel.GetExternalReferenceName
End Sub
'------------------------------------------
```

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.BreakAllExternalReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferencesCount`
- `IModelDoc2.LockAllExternalReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.UpdateExternalFileReferences`
- `IModelDoc2.IListAuxiliaryExternalFileReferences`
