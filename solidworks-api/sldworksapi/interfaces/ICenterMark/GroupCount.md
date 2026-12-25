---
type: property
interface: ICenterMark
member: GroupCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [dimensions]
readonly: true
---

# ICenterMark.GroupCount

Gets the number of center marks in a center mark set.

## Signature

```csharp
System.Int32 GroupCount {get;}
```

## Return Value

Number of center marks in a center mark set

## Remarks

If the center mark is in a center mark set (i.e., a linear or circular pattern), then:
- you can only change the length of the arms of any of the center marks in that pattern; you cannot change any other properties of those center marks. Call ICenterMark::IsGrouped to determine if a center mark is in a center mark set.
- use this property to get a range of valid values for ICenterMark::GetExtendedLength's and ICenterMark::SetExtendedLength's GroupID parameter. You can use a value from 0 to the number of center marks in a center mark set for the GroupID parameter.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get and Set Center Mark Set (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_CSharp.htm)
- [Get and Set Center Mark Set (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_VBNET.htm)
- [Get and Set Center Mark Set (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Center_Marks_Set_Example_VBA.htm)
