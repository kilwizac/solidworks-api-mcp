---
type: method
interface: ICenterMark
member: HasDetachCenterMark
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# ICenterMark.HasDetachCenterMark

Gets whether the selected center mark set contains any detached center marks.

## Signature

```csharp
System.Boolean HasDetachCenterMark()
```

## Return Value

True if the selected center mark set contains any detached center marks, false if not

## Remarks

You must select the center mark set before calling this method. To determine if a center mark is in a center mark set (i.e., a linear or circular pattern), use ICenterMark::IsGrouped.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get and Set Center Mark Set (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_CSharp.htm)
- [Get and Set Center Mark Set (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_VBNET.htm)
- [Get and Set Center Mark Set (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_VBA.htm)

## See Also

- `ICenterMark.IsGrouped`
- `ICenterMark.GroupCount`
- `ICenterMark.IsDetached`
- `ICenterMark.ReattachToCenterMarkGroup`
- `ICenterMark.AddToCenterMarkGroup`
