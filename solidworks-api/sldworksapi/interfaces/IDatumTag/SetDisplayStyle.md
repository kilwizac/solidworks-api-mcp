---
type: method
interface: IDatumTag
member: SetDisplayStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP4
categories: [dimensions]
---

# IDatumTag.SetDisplayStyle

Sets the display style of this datum tag.

## Signature

```csharp
System.Boolean SetDisplayStyle(System.Boolean UseDoc, System.Int32 Style)
```

## Parameters

- `UseDoc` (System.Boolean): True to use the document setting for the datum tag's display style, false to not
- `Style` (System.Int32): Display style as defined in swDatumDisplayType_e

## Return Value

True if the specified display style is set, false if not

## Availability

SOLIDWORKS 2006 SP4, Revision Number 14.4

## See Also

- `IDatumTag.GetDisplayStyle`
- `IDatumTag.GetUseDocDisplayStyle`
