---
type: property
interface: ICommandGroup
member: CommandID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
readonly: true
---

# ICommandGroup.CommandID

Gets the command ID for the specified item in the CommandGroup.

## Signature

```csharp
System.Int32 CommandID(System.Int32 CommandIndex) {get;}
```

## Parameters

- `CommandIndex` (System.Int32): Index of the item in the CommandGroup

## Return Value

Command ID of the specified item

## Remarks

The value of CommandIndex is the value returned by ICommandGroup::AddCommandItem2.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)

## See Also

- `ISldWorks.GetCommandID`
- `ICommandGroup.NumberOfGroupItems`
