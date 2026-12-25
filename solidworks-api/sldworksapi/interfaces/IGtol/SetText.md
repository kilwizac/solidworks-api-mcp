---
type: method
interface: IGtol
member: SetText
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP3
categories: [dimensions]
---

# IGtol.SetText

Sets the specified text part of this GTol.

## Signature

```csharp
System.Boolean SetText(System.Int32 WhichText, System.String Text)
```

## Parameters

- `WhichText` (System.Int32): Text to set as defined in swGTolTextParts_e
- `Text` (System.String): New content for the specified WhichText

## Return Value

True if successful, false if not

## Remarks

After calling this method, call IModelView::GraphicsRedraw to see the new text.

## Availability

SOLIDWORKS 2011 SP03, Revision Number 19.3

## Examples

- [Set Text in Datum Tags and GTols (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Text_in_Datum_Tags_and_GTols_Example_VB.htm)
- [Set Text in Datum Tags and GTols (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Text_in_Datum_Tags_and_GTols_Example_VBNET.htm)
- [Set Text in Datum Tags and GTols (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Text_in_Datum_Tags_and_GTols_Example_CSharp.htm)

## See Also

- `IGtol.GetText`
