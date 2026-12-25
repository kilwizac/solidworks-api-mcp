---
type: method
interface: ISWPropertySheet
member: AddPagex64
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP1
categories: [ui]
---

# ISWPropertySheet.AddPagex64

Adds a CPropertyPage-derived page to an ISWPropertySheet in 64-bit applications.

## Signature

```csharp
System.Int32 AddPagex64(System.Int64 Page)
```

## Parameters

- `Page` (System.Int64): Pointer to the CPropertyPage to add, cast to a long long

## Return Value

True if successful, false if not

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

## Availability

SOLIDWORKS 2010 SP01, Revision Number 18.1

## See Also

- `ISWPropertySheet.AddPage`
