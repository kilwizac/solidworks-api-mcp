---
type: method
interface: IView
member: ShowModelBreakState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [drawings, ui]
---

# IView.ShowModelBreakState

Sets whether to display the specified Model Break View.

## Signature

```csharp
System.Boolean ShowModelBreakState(System.Boolean ShowIt, System.String BreakName)
```

## Parameters

- `ShowIt` (System.Boolean): True to display the Model Break View specified in BreakName, false to not
- `BreakName` (System.String): Name of Model Break View to display

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2015 FCS, Release Number 23.0

## Examples

- [Get and Set Model Break View Display (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Model_Break_View_Display_Example_VB.htm)
- [Get and Set Model Break View Display (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Model_Break_View_Display_Example_VBNET.htm)
- [Get and Set Model Break View Display (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Model_Break_View_Display_Example_CSharp.htm)

## See Also

- `IView.IsModelBreakState`
