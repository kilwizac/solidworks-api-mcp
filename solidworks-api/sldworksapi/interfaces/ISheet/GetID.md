---
type: method
interface: ISheet
member: GetID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings]
---

# ISheet.GetID

Gets the ID of this drawing sheet.

## Signature

```csharp
System.Int32 GetID()
```

## Return Value

ID of the drawing sheet

## Remarks

Each drawing sheet:
- is assigned a unique ID. This ID does not change if you change the name of the drawing sheet.
- cannot be assigned by applications or users.
- is not the same as a persistent reference ID.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get ID of Active Configuration or Current Drawing Sheet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_ID_of_Active_Configuration_or_Current_Drawing_Sheet_Example_VBNET.htm)
- [Get ID of Active Configuration or Current Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_ID_of_Active_Configuration_or_Current_Drawing_Sheet_Example_VB.htm)
- [Get ID of Active Configuration or Current Drawing Sheet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_ID_of_Active_Configuration_or_Current_Drawing_Sheet_Example_CSharp.htm)
