---
type: method
interface: IPropertyManagerPage2
member: EnableButton
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [ui]
---

# IPropertyManagerPage2.EnableButton

Sets whether to enable the buttons on the PropertyManager.

## Signature

```csharp
System.Boolean EnableButton(System.Int32 WhichOne, System.Boolean Enable)
```

## Parameters

- `WhichOne` (System.Int32): Button as defined in swPropertyManagerPageButtons e
- `Enable` (System.Boolean): True enables the button, false disables it

## Return Value

True if the button was enabled or disabled, false if not

## Remarks

You can only call this method after the page is displayed.

By default, all of the specified buttons that appear at the top of the PropertyManager are initially enabled, except for the Previous Page button.

NOTE: The intended use of this method is to disable the Previous Page button when the first of multiple pages is displayed and to disable the Next Page button when the last of multiple pages is displayed. However, you can use it whenever you want.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IPropertyManagerPageButton`
