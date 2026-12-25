---
type: property
interface: ISldWorks
member: FrameLeft
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.FrameLeft

Gets or sets the left position of the SOLIDWORKS window.

## Signature

```csharp
System.Int32 FrameLeft {get; set;}
```

## Return Value

Left position of SOLIDWORKS window in pixels

## Remarks

This property is valid only if ISldWorks::FrameState is swWindowState_e.swWindowNormal.

## Availability

SOLIDWORKS 2009 SP0 and later

## See Also

- `ISldWorks.FrameHeight`
- `ISldWorks.FrameTop`
- `ISldWorks.FrameWidth`
- `IModelView.FrameHeight`
- `IModelView.FrameLeft`
- `IModelView.FrameState`
- `IModelView.FrameTop`
- `IModelView.FrameWidth`
