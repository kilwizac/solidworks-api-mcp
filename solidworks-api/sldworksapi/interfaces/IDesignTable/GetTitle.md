---
type: method
interface: IDesignTable
member: GetTitle
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [documents]
---

# IDesignTable.GetTitle

Gets the design table title.

## Signature

```csharp
System.String GetTitle()
```

## Return Value

Design table title

## Remarks

This method returns the title of the design table. If the title row is absent, then this method returns an empty string. If the title row exists but there is no title, then this method returns a single space.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Design Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_VB.htm)
- [Get Design Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_VBNET.htm)
- [Get Design Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Design_Table_Example_CSharp.htm)
