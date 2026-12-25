---
type: property
interface: IDowelSymbol
member: Flipped
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
readonly: false
---

# IDowelSymbol.Flipped

Gets or sets whether to flip this dowel symbol.

## Signature

```csharp
System.Boolean Flipped {get; set;}
```

## Return Value

True if the dowel is flipped, false if it is not

## Remarks

Call IModelDoc2::EditRebuild3 after flipping the dowel pin symbol.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Flip Dowel Pin Symbol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Dowel_Pin_Symbol_Example_VB.htm)
- [Flip Dowel Pin Symbol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Dowel_Pin_Symbol_Example_CSharp.htm)
- [Flip Dowel Pin Symbol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Flip_Dowel_Pin_Symbol_Example_VBNET.htm)
