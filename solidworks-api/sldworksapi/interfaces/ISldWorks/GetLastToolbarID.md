---
type: method
interface: ISldWorks
member: GetLastToolbarID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetLastToolbarID

Gets the ID of the last toolbar added to the CommandManager.

## Signature

```csharp
System.Int32 GetLastToolbarID()
```

## Return Value

ID of the last toolbar added to the CommandManager

## Remarks

See CommandManager and CommandGroups to learn how to create a CommandManager and add and remove CommandGroups.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISldWorks.GetCommandID`
- `ISldWorks.GetCommandManager`
- `ICommandGroup`
