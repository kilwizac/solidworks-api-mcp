---
type: method
interface: ISldWorks
member: GetMenuStrings
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2007 SP2
categories: [core, documents, ui]
---

# ISldWorks.GetMenuStrings

Gets the name of the parent menu of the specified menu command.

## Signature

```csharp
System.String GetMenuStrings(System.Int32 CommandID, System.Int32 DocumentType, out System.String ParentMenuName)
```

## Parameters

- `CommandID` (System.Int32): Command ID of the command whose parent menu's name you want
- `DocumentType` (System.Int32): Document types in which this command exists as defined in swDocumentTypes_e
- `ParentMenuName` (System.String): Name of the parent menu of the specified menu command

## Return Value

Menu string

## Remarks

Use this method with methods that require you to supply the name of the menu, such as ISldWorks::RemoveMenu, IFrame::RenameMenu and IFrame::RemoveMenu.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2
