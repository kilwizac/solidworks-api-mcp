---
type: method
interface: ISldWorks
member: GetActiveDisplayPane
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2024 SP2
categories: [core, documents, ui]
---

# ISldWorks.GetActiveDisplayPane

Gets the active Display Pane.

## Signature

```csharp
System.Int32 GetActiveDisplayPane()
```

## Return Value

Active display pane as defined by swDisplayPaneIndex_e

## Availability

SOLIDWORKS 2024 SP02, Revision Number 32.2

## Examples

- [Create Task Pane View Add-in (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_TaskPaneView_Add-in_Example_CSharp.htm)

## See Also

- `IModelDocExtension.IsDisplayPaneVisible`
