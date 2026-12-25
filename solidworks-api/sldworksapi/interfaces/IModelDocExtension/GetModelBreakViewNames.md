---
type: method
interface: IModelDocExtension
member: GetModelBreakViewNames
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, ui]
---

# IModelDocExtension.GetModelBreakViewNames

Gets the names and number of the Model Break Views in the current configuration of the active model.

## Signature

```csharp
System.Int32 GetModelBreakViewNames(out System.Object Views)
```

## Parameters

- `Views` (System.Object): Names of Model Break Views

## Return Value

Number of Model Break Views

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Names and Show Model Break Views (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_and_Show_Model_Break_Views_Example_CSharp.htm)
- [Get Names and Show Model Break Views (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_and_Show_Model_Break_Views_Example_VBNET.htm)
- [Get Names and Show Model Break Views (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_and_Show_Model_Break_Views_Example_VB.htm)

## See Also

- `IModelDocExtension.ShowModelBreakView`
- `IView3D.ModelBreakViewName`
