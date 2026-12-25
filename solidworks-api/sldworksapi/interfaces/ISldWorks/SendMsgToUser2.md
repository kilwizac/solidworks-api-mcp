---
type: method
interface: ISldWorks
member: SendMsgToUser2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.SendMsgToUser2

Displays a message box containing a message to the user, who is required to interact with it before continuing.

## Signature

```csharp
System.Int32 SendMsgToUser2(System.String Message, System.Int32 Icon, System.Int32 Buttons)
```

## Parameters

- `Message` (System.String): Message for user
- `Icon` (System.Int32): Icon to show in the message box as defined in swMessageBoxIcon_e
- `Buttons` (System.Int32): Buttons to show in the message box as defined in swMessageBoxBtn_e

## Return Value

Value corresponding to the button the user clicked as defined in swMessageBoxResult_e

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Detecting In-context Edit (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edit_In_Context_Example_CPlusPlus_COM.htm)
- [Access Selections (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Selections_Example_VB.htm)
- [Save Drawing As DXF (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Drawing_as_DXF_Example_VB.htm)
- [Save Drawing as DXF (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Drawing_as_DXF_Example_VBNET.htm)
- [Save Drawing as DXF (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Drawing_as_DXF_Example_CSharp.htm)
- [Get Names of Configurations Using Variant (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/ConfigurationTraversalCPP.htm)
