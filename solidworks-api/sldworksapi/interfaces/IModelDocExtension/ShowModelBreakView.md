---
type: method
interface: IModelDocExtension
member: ShowModelBreakView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.ShowModelBreakView

Gets whether to show or hide the specified Model Break View in the current configuration of the active model.

## Signature

```csharp
System.Boolean ShowModelBreakView(System.Boolean ShowView, System.String ViewName)
```

## Parameters

- `ShowView` (System.Boolean): True to show the Model Break View, false to hide it
- `ViewName` (System.String): Name of Model Break View to show or hide

## Return Value

True if the method executed, false if it did not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Names and Show Model Break Views (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_and_Show_Model_Break_Views_Example_CSharp.htm)
- [Get Names and Show Model Break Views (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_and_Show_Model_Break_Views_Example_VBNET.htm)
- [Get Names and Show Model Break Views (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_and_Show_Model_Break_Views_Example_VB.htm)

## See Also

- `IModelDocExtension.GetModelBreakViewNames`
