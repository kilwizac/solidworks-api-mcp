---
type: method
interface: ISldWorks
member: GetLastSaveError
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetLastSaveError

Gets the last save error issued by Microsoft in the current session.

## Signature

```csharp
System.Object GetLastSaveError(out System.Object FilePath, out System.Object ErrorCode)
```

## Parameters

- `FilePath` (System.Object): Path name of the document causing the save error
- `ErrorCode` (System.Object): Error code of the save

## Return Value

Text message of the save error

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Last Save Error (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Last_Save_Error_Example_VB.htm)
- [Get Last Save Error (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Last_Save_Error_Example_VBNET.htm)
- [Get Last Save Error (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Last_Save_Error_Example_CSharp.htm)

## See Also

- `ISldWorks.GetErrorMessages`
