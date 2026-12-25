---
type: method
interface: IModelDocExtension
member: SetApiUndoObject
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.SetApiUndoObject

Implements an undo object for an add-in application.

## Signature

```csharp
System.Boolean SetApiUndoObject(System.Object PHandler, System.String DisplayName)
```

## Parameters

- `PHandler` (System.Object): Undo object
- `DisplayName` (System.String): Name to display in the SOLIDWORKS undo list

## Return Value

True if the undo object is implemented, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Automate Add-in's Undo Commands (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Automate_Add-in_s_Undo_Commands_Example_VB.htm)
