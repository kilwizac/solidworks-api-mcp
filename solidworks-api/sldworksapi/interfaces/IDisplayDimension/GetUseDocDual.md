---
type: method
interface: IDisplayDimension
member: GetUseDocDual
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IDisplayDimension.GetUseDocDual

Gets whether this display dimension uses the document setting for positioning dual dimensions.

## Signature

```csharp
System.Boolean GetUseDocDual()
```

## Return Value

True if this display dimension uses its dual dimension's top, bottom, right, or left document setting, false if the display dimension uses a setting opposite of the dual dimension's top, bottom, right, or left document setting

## Remarks

Use IDisplayDimension::SetDual to set the dual dimension's top, bottom, right, or left setting for this display dimension.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDisplayDimension.Split`
