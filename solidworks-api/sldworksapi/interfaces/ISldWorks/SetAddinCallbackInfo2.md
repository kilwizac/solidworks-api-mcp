---
type: method
interface: ISldWorks
member: SetAddinCallbackInfo2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, documents, ui]
---

# ISldWorks.SetAddinCallbackInfo2

Sets add-in callback commands.

## Signature

```csharp
System.Boolean SetAddinCallbackInfo2(System.Int64 ModuleHandle, System.Object AddinCallbacks, System.Int32 Cookie)
```

## Parameters

- `ModuleHandle` (System.Int64): Instance handle of the add-in
- `AddinCallbacks` (System.Object): Object that includes the add-in callback methods
- `Cookie` (System.Int32): Add-in ID; this is the same cookie you specify in ISwAddin::ConnectToSW

## Return Value

True if the add-in callback commands are set, false if not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)

## See Also

- `ISldWorks.AddCallback`
- `ISldWorks.RemoveCallback`
- `ISldWorks.CallBack`
