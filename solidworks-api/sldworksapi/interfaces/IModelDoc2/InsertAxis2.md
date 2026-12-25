---
type: method
interface: IModelDoc2
member: InsertAxis2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertAxis2

Inserts a reference axis based on the currently selected items with an option to automatically size the axis.

## Signature

```csharp
System.Boolean InsertAxis2(System.Boolean AutoSize)
```

## Parameters

- `AutoSize` (System.Boolean): True if axis is to be automatically sized, false if not

## Return Value

True if the reference axis is created successfully, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Revolve Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Revolve_Features_Example_VB.htm)
- [Create Revolve Features (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Revolve_Features_Example_VBNET.htm)
- [Create Revolve Features (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Revolve_Features_Example_CSharp.htm)
