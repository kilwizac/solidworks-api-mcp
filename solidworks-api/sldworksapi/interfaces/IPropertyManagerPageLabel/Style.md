---
type: property
interface: IPropertyManagerPageLabel
member: Style
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
readonly: false
---

# IPropertyManagerPageLabel.Style

Gets or sets style-related properties of this label.

## Signature

```csharp
System.Int32 Style {get; set;}
```

## Return Value

Control style as defined in swPropMgrPageLabelStyle_e

## Remarks

You can only set this property before the PropertyManager is displayed.

This property value is a combination of several boolean values, each represented by a bit in this long value. The different values are represented in the swPropMgrPageLabelStyle_e enumeration. For example, to set a label control to have its text right-justified,
you should set the Style argument to swPropMgrPageLabelStyle_RightText. By default, the text in PropertyManagerPageLabel is left-justified.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
