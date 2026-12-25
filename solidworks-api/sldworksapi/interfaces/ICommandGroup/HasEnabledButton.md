---
type: property
interface: ICommandGroup
member: HasEnabledButton
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
readonly: true
---

# ICommandGroup.HasEnabledButton

Gets whether any buttons in this CommandGroup are enabled.

## Signature

```csharp
System.Boolean HasEnabledButton {get;}
```

## Return Value

True if at least one CommandGroup button is enabled, false if not

## Remarks

Add-in applications can call this method to determine whether to disable flyout buttons in the CommandManager.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20

## Examples

- [Create Flyouts in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_CSharp.htm)
- [Create Flyouts in the CommandManager (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Flyouts_in_the_CommandManager_Example_VBNET.htm)

## See Also

- `ICommandGroup.AddCommandItem2`
