---
type: method
interface: ICommandTab
member: GetCommandTabBoxCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# ICommandTab.GetCommandTabBoxCount

Gets the number of tab boxes on this CommandManager tab.

## Signature

```csharp
System.Int32 GetCommandTabBoxCount()
```

## Return Value

Number of CommandManager tab boxes on this CommandManager tab

## Remarks

Call this method before calling ICommandTab::IGetCommandTabBoxes to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICommandTab.AddCommandTabBox`
- `ICommandTab.CommandTabBoxes`
- `ICommandTab.RemoveCommandTabBox`
