---
type: property
interface: ICommandGroup
member: ShowInDocumentType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [ui]
readonly: false
---

# ICommandGroup.ShowInDocumentType

Gets or sets the types of documents to show this CommandGroup.

## Signature

```csharp
System.Int32 ShowInDocumentType {get; set;}
```

## Return Value

Types of documents in which to show this CommandGroup as defined in swDocTemplateTypes_e

## Remarks

This method only affects menus. The toolbar for the CommandGroup will be visible in every context, i.e., none, part, assembly, or drawing.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Create Submenus in the CommandManager (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Submenus_in_the_CommandManager_Example_CSharp.htm)
