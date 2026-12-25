---
type: method
interface: IMouse
member: MouseWheelXYZ
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [ui]
---

# IMouse.MouseWheelXYZ

Zoom in or zoom out using the mouse.

## Signature

```csharp
System.Boolean MouseWheelXYZ(System.Double X, System.Double Y, System.Double Z, System.Int32 Clicks, System.Int32 Flags)
```

## Parameters

- `X` (System.Double): x coordinate where to move the pointer
- `Y` (System.Double): y coordinate where to move the pointer
- `Z` (System.Double): z coordinate where to move the pointer
- `Clicks` (System.Int32): Number of clicks to zoom in and out; specify -120 to to zoom in one click and specify 120 to to zoom out
- `Flags` (System.Int32): Mouse command as defined in swMouse_e (see Remarks)

## Return Value

True if the operation succeeded, false if not

## Remarks

To use this method and access SOLIDWORKS commands, you must add a reference to SOLIDWORKS version Commands type library (substitute the actual SOLIDWORKS version number for version) or SolidWorks.Interop.swcommands.dll, typically installed in install_dir\api\redist.

The coordinate system is the model's coordinate system.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of IMouse.MouseWheelXYZ](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMouse~MouseWheelXYZ.html)
