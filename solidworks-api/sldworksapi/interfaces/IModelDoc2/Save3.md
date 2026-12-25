---
type: method
interface: IModelDoc2
member: Save3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.Save3

Saves the current document.

## Signature

```csharp
System.Boolean Save3(System.Int32 Options, ref System.Int32 Errors, ref System.Int32 Warnings)
```

The help page gives `Errors` and `Warnings` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Options` (System.Int32): Mode in which to save the document as defined in swSaveAsOptions_e
- `Errors` (System.Int32): Errors that caused the save operation to fail as defined in swFileSaveError_e
- `Warnings` (System.Int32): Warnings or extra information generated during the save operation as defined in swFileSaveWarning_e

## Return Value

True if the save was successful, false if not

## Remarks

| If saving the file... | Then... |
|---|---|
| Succeeds | Return value is true; Errors argument is 0 |
| Fails | Return value is false; Errors argument contains a bitwise OR of the error codes that were generated when saving the document |

You can find the masks to check against in the swFileSaveError_e enumeration.

Even if the file is saved successfully, there might be warnings or information that occur during the save that might interest you. The Warnings argument contains a bitwise OR of the warning codes that were generated when saving the document. You can find the masks to check against in the swFileSaveWarning_e enumeration.

| If you do not want SOLIDWORKS to return... | Then pass in null or Nothing for... |
|---|---|
| Error information | Errors argument |
| Warning information | Warnings argument |

This method results in FileSaveNotify being sent to any application listening.

See IModelDocExtension::SaveAs if this is new document, this document is to be saved to a file with a new name, or this document is to be saved to a version of a particular format.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Save File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_Example_VB.htm)
- [Save File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_Example_VBNET.htm)
- [Save File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_File_Example_CSharp.htm)
- [Rename Component and Update References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_CSharp.htm)
- [Rename Component and Update References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VBNET.htm)
- [Rename Component and Update References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rename_Component_and_Update_References_Example_VB.htm)

## See Also

- `ISldWorks.QuitDoc`
