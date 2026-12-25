---
type: method
interface: IDisplayDimension
member: SetExtensionLineAsCenterline
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
---

# IDisplayDimension.SetExtensionLineAsCenterline

Sets whether the specified extension line is a centerline.

## Signature

```csharp
System.Boolean SetExtensionLineAsCenterline(System.Int16 ExtIndex, System.Boolean Centerline)
```

## Parameters

- `ExtIndex` (System.Int16): Index of extension line to set
- `Centerline` (System.Boolean): True to make extension line a centerline, false to not

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0
