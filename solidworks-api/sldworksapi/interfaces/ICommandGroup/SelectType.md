---
type: property
interface: ICommandGroup
member: SelectType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [selections, ui]
readonly: false
---

# ICommandGroup.SelectType

This property:
- gets the type of object selected on the context sensitive, pop-up menu.
- sets the type of object that the user must select to show the context sensitive, pop-up menu.

## Signature

```csharp
System.Int32 SelectType {get; set;}
```

## Return Value

Type of object as defined in swSelectType_e

## Remarks

This property only applies to CommandGroups created using ICommandManager::AddContextMenu.

If setting SelectType to a custom feature type such as an attribute (swSelATTRIBUTES),
then you must use ICommandGroup::CustomNames to set the name of the attribute definition.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14
