---
type: method
interface: ISldWorks
member: GetCommandManager
returns: CommandManager
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetCommandManager

Gets the CommandManager for the specified add-in.

## Signature

```csharp
CommandManager GetCommandManager(System.Int32 Cookie)
```

## Parameters

- `Cookie` (System.Int32): Cookie specified in ISwAddin::ConnectToSW

## Return Value

CommandManager

## Remarks

See CommandManager and CommandGroups for details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create Submenus in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Submenus_in_the_CommandManager_Example_CSharp.htm)
