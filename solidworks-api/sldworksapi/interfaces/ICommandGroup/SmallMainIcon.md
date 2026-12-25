---
type: property
interface: ICommandGroup
member: SmallMainIcon
returns: System.String
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# ICommandGroup.SmallMainIcon

Obsolete. Superseded by ICommandGroup::MainIconList.

## Signature

```csharp
System.String SmallMainIcon {get; set;}
```

## Return Value

Path of the small bitmap or PNG for this CommandGroup

## Remarks

The small bitmap must be 16x16 and use a 256-color palette.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Create Submenus in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Submenus_in_the_CommandManager_Example_CSharp.htm)

## See Also

- `ICommandGroup.AddCommandItem2`
- `ICommandGroup.LargeIconList`
- `ICommandGroup.LargeMainIcon`
- `ICommandGroup.SmallIconList`
