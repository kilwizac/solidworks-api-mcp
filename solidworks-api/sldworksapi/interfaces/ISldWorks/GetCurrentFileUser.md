---
type: method
interface: ISldWorks
member: GetCurrentFileUser
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetCurrentFileUser

Gets the name of the user who has the the specified document open.

## Signature

```csharp
System.String GetCurrentFileUser(System.String FilePathName)
```

## Parameters

- `FilePathName` (System.String): Full path and filename of the document

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.GetCurrentFileUser](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~GetCurrentFileUser.html)
