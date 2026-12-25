---
type: method
interface: IBomTable
member: Attach3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [drawings]
---

# IBomTable.Attach3

Activates the BOM.

## Signature

```csharp
System.Boolean Attach3()
```

## Return Value

True if successfully attached, false if not

## Remarks

If you want SOLIDWORKS to run in the background, then do not use this method. Using this method will cause SOLIDWORKS to become visible.

You must call this method before using any of the IBomTable methods.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBomTable.Detach`
