---
type: method
interface: IModelDocExtension
member: SavePackAndGo
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.SavePackAndGo

Saves the files designated for Pack and Go to either a folder or Zip file.

## Signature

```csharp
System.Object SavePackAndGo(PackAndGo PackAndGo)
```

## Parameters

- `PackAndGo` (PackAndGo): Pack and Go object

## Return Value

Array of the status codes of Pack and Go as defined in swPackAndGoSaveStatus_e

## Remarks

After providing Pack and Go input, call this method to execute Pack and Go and end the Pack and Go session. A subsequent call to this method will fail without again providing Pack and Go input.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Pack and Go an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_CSharp.htm)
- [Pack and Go an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VBNET.htm)
- [Pack and Go an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VB.htm)
- [Add and Remove Files from Pack and Go (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_CSharp.htm)
- [Add and Remove Files from Pack and Go (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_VBNET.htm)
- [Add and Remove Files from Pack and Go (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Files_from_Pack_and_Go_Example_VB.htm)
